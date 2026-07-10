import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const rolesRequeridos = this.reflector.get<string[]>('roles', context.getHandler());
    if (!rolesRequeridos) return true;

    const { user } = context.switchToHttp().getRequest();
    const tienePermiso = rolesRequeridos.includes(user.rol);

    if (!tienePermiso) {
      throw new ForbiddenException('No tienes permisos para esta acción');
    }
    return true;
  }
}