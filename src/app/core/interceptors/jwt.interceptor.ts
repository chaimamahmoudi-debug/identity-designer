// src/app/core/interceptors/jwt.interceptor.ts
import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
}

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = 'test-token'; // Or your valid JWT
    const xsrfToken = getCookie('XSRF-TOKEN');
    const headers: any = {
      Authorization: `Bearer ${token}`
    };
    if (xsrfToken) {
      headers['X-XSRF-TOKEN'] = xsrfToken;
    }
    const authReq = req.clone({ setHeaders: headers });
    return next.handle(authReq);
  }
}