"""
Central WebSocket routing. Each app that needs realtime features
(e.g. chat, notifications) contributes its own routing module here.
"""

from apps.chat.routing import websocket_urlpatterns as chat_urlpatterns
from apps.notifications.routing import (
    websocket_urlpatterns as notifications_urlpatterns,
)

websocket_urlpatterns = chat_urlpatterns + notifications_urlpatterns
