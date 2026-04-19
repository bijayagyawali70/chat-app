export interface User {
  userId: string;
  username: string;
  email: string;
}

export interface Message {
  text: string;
  username: string;
  timeStamp: string;
}

export interface WSMessage {
  type: "message" | "history";
  text?: string;
  username?: string;
  timeStamp?: string;
  messages?: Message[];
}
