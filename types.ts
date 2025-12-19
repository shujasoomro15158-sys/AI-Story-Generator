
export interface Story {
  title: string;
  content: string;
  theme: string;
  timestamp: number;
}

export interface StoryState {
  story: Story | null;
  isLoading: boolean;
  error: string | null;
}
