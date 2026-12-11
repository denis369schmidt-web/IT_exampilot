import { api } from "./client";
import { DashboardSummary, Topic } from "../types";
import { demoStore, isDemoMode } from "./demoStore";

export async function getTopics() {
  if (isDemoMode) return demoStore.listTopics();
  const response = await api.get<{ topics: Topic[] }>("/topics");
  return response.data.topics;
}

export async function createTopic(input: {
  title: string;
  category: string;
  examPart: string;
  difficulty: string;
  status: string;
  progress: number;
  notes?: string;
}) {
  if (isDemoMode) return demoStore.createTopic(input);
  const response = await api.post<{ topic: Topic }>("/topics", input);
  return response.data.topic;
}

export async function deleteTopic(id: string) {
  if (isDemoMode) return demoStore.deleteTopic(id);
  await api.delete(`/topics/${id}`);
}

export async function getDashboardSummary() {
  if (isDemoMode) return demoStore.summary();
  const response = await api.get<DashboardSummary>("/dashboard/summary");
  return response.data;
}
