import { WSMessage } from "../types";
import { getAccessToken } from "../utils/token";
import { BASE_URL } from "./api";

const WS_URL = BASE_URL.replace("http", "ws");

let ws: WebSocket | null = null;

interface ConnectOptions {
  onMessage: (data: WSMessage) => void;
  onOpen?: () => void;
  onClose?: () => void;
}

export const connectWebSocket = async ({
  onMessage,
  onOpen,
  onClose,
}: ConnectOptions): Promise<void> => {
  const token = await getAccessToken();

  // ← add these logs
  console.log("Token found:", !!token);
  console.log("Connecting to:", `${WS_URL}?token=${token?.slice(0, 20)}...`);

  if (!token) {
    console.log("No token — cannot connect");
    return;
  }

  ws = new WebSocket(`${WS_URL}?token=${token}`);

  ws.onopen = () => {
    console.log("WebSocket connected");
    onOpen?.();
  };

  ws.onmessage = (e: MessageEvent) => {
    try {
      const data: WSMessage = JSON.parse(e.data);
      onMessage(data);
    } catch {
      console.error("Failed to parse message");
    }
  };

  ws.onerror = (e: Event) => console.error("WebSocket error:", e);

  ws.onclose = () => {
    console.log("WebSocket disconnected");
    onClose?.();
  };
};

export const sendMessage = (text: string): void => {
  if (ws?.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ text }));
  }
};

export const disconnectWebSocket = (): void => {
  ws?.close();
  ws = null;
};
