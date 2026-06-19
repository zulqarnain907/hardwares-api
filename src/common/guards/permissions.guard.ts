import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/roles.decorator';
import { ROLE_PERMISSIONS, UserRole, Permission } from '../enums/role.enum';
import { User } from '../../users/entities/user.entity';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<(string | Permission)[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    ) as string[];

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{ user: User }>();
    const user = request.user;

    if (!user || !user.role) {
      throw new ForbiddenException('No user found on request');
    }

    const userRole = user.role.name as UserRole;
    const rolePermissions = ROLE_PERMISSIONS[userRole] || [];

    const hasPermission = requiredPermissions.every((permission) =>
      rolePermissions.includes(permission as Permission),
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        `Role ${userRole} does not have required permissions`,
      );
    }

    return true;
  }
}