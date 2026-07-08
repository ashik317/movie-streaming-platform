import logging

from rest_framework.views import exception_handler

logger = logging.getLogger("django.request")


def custom_exception_handler(exc, context):
    """
    Wraps DRF's default exception handler to return a consistent
    error envelope: {"success": False, "message": ..., "errors": ...}
    """
    response = exception_handler(exc, context)

    if response is not None:
        logger.error("API error: %s | context: %s", exc, context.get("view"))
        response.data = {
            "success": False,
            "message": "Request failed.",
            "errors": response.data,
        }
    return response
