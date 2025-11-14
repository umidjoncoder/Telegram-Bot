
export enum AppStep {
  IDEA = 1,
  NAME = 2,
  PROFILE_PIC = 3,
  BIO = 4,
  SUMMARY = 5,
}

export interface BotCreationData {
  initialIdea: string;
  refinedIdea: string;
  name: string;
  profilePicUrl: string;
  bio: string;
  welcomeMessage: string;
}
