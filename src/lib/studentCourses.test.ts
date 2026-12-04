import { beforeEach, describe, expect, it, vi } from "vitest";
import { loadStudentCourses } from "./studentCourses";
import { queryKeys } from "@/hooks/useQueryKeys";

const mocks = vi.hoisted(() => ({ from: vi.fn(), rpc: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: mocks }));

describe("Cursos na visão de aluno", () => {
  const eq = vi.fn();
  const order = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
    const query = { select: vi.fn().mockReturnThis(), eq, order };
    eq.mockReturnValue(query);
    mocks.from.mockReturnValue(query);
    mocks.rpc.mockResolvedValue({ data: [], error: null });
  });

  it("consulta somente matrículas do próprio Master, preservando cursos sem matrícula", async () => {
    const courses = [
      { id: "concluido", enrollments: [{ id: "1", status: "completed" }] },
      { id: "andamento", enrollments: [{ id: "2", status: "in_progress" }] },
      { id: "novo", enrollments: [] },
    ];
    order.mockResolvedValue({ data: courses, error: null });
    expect(await loadStudentCourses("master-id")).toEqual(courses);
    expect(eq).toHaveBeenCalledWith("enrollments.user_id", "master-id");
  });

  it("mantém o bloqueio de cursos devolvido pelo servidor para alunos comuns", async () => {
    order.mockResolvedValue({ data: [{ id: "expirado" }, { id: "liberado" }], error: null });
    mocks.rpc.mockResolvedValue({ data: ["expirado"], error: null });
    expect(await loadStudentCourses("aluno-id")).toEqual([{ id: "liberado" }]);
  });

  it("não compartilha o cache de cursos pessoais entre contas", () => {
    expect(queryKeys.tracks.studentList("master-id")).not.toEqual(queryKeys.tracks.studentList("aluno-id"));
  });

  it("não transforma erro de permissão em lista vazia", async () => {
    const error = new Error("permission denied");
    order.mockResolvedValue({ data: null, error });
    await expect(loadStudentCourses("master-id")).rejects.toThrow("permission denied");
  });
});