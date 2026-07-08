"""
Placeholder Channels consumer for the real-time chat module.
Full implementation (typing indicators, read receipts, presence,
file sharing) is built out in the Chat module of the course.
"""

from channels.generic.websocket import AsyncJsonWebsocketConsumer


class ChatConsumer(AsyncJsonWebsocketConsumer):
    async def connect(self):
        self.room_name = self.scope["url_route"]["kwargs"]["room_name"]
        self.room_group_name = f"chat_{self.room_name}"

        await self.channel_layer.group_add(self.room_group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(self.room_group_name, self.channel_name)

    async def receive_json(self, content, **kwargs):
        await self.channel_layer.group_send(
            self.room_group_name, {"type": "chat.message", "message": content}
        )

    async def chat_message(self, event):
        await self.send_json(event["message"])
