from fastapi import APIRouter, Depends, Request
from app.api.dependencies.auth import get_current_user
from app.schema.auth_schema import LoginRequest, TokenResponse, RefreshTokenRequest, ForgotPasswordRequest, VerifyResetCodeRequest, ResetPasswordRequest
from app.schema.user_schema import UserResponse
from app.services.auth_service import AuthService
from app.services.rate_limit_service import enforce_request_limit
router = APIRouter(prefix='/auth', tags=['Auth'])
service = AuthService()

@router.post('/', response_model=TokenResponse)
async def login(user: LoginRequest, request: Request):
    await enforce_request_limit(request, 'admin-login', user.username, ip_limit=30, identity_limit=8)
    return await service.login(user.username, user.password)

@router.post('/refresh', response_model=TokenResponse)
async def refresh(data: RefreshTokenRequest):
    return await service.refresh(data.refresh_token)

@router.post('/logout')
async def logout(data: RefreshTokenRequest):
    return await service.logout(data.refresh_token)

@router.get('/me', response_model=UserResponse)
async def get_me(current_user=Depends(get_current_user)):
    return await service.repository.get_by_id(current_user['sub'])

@router.post('/forgot-password')
async def forgot_password(data: ForgotPasswordRequest, request: Request):
    await enforce_request_limit(request, 'admin-password-reset-request', data.email, ip_limit=5, identity_limit=3, window_seconds=3600)
    return await service.forgot_password(data.email)

@router.post('/verify-reset-code')
async def verify_reset_code(data: VerifyResetCodeRequest, request: Request):
    await enforce_request_limit(request, 'admin-password-reset-check', data.email, ip_limit=20, identity_limit=8)
    return await service.verify_reset_code(data.email, data.code)

@router.post('/reset-password')
async def reset_password(data: ResetPasswordRequest, request: Request):
    await enforce_request_limit(request, 'admin-password-reset-finalize', data.email, ip_limit=12, identity_limit=5)
    return await service.reset_password(data.email, data.code, data.new_password)

@router.post('/reset-status')
async def reset_status(data: ForgotPasswordRequest, request: Request):
    await enforce_request_limit(request, 'admin-password-reset-status', data.email, ip_limit=20, identity_limit=8)
    email = data.email
    return await service.get_reset_status(email)
