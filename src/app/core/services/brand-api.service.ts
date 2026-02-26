
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError, Observable } from 'rxjs';
import {
  SessionRequest,
  BrandIdentityResponse,
  RegenerateColorsRequest,
  RegenerateColorsResponse,
  RegenerateTypographyRequest,
  RegenerateTypographyResponse,
  GenerateLogoRequest,
  GenerateLogoResponse,
  RefineLogoPromptRequest,
  RefineLogoPromptResponse,
  EditLogoRequest,
  EditLogoResponse,
  GenerateStationeryVisualsRequest,
  GenerateStationeryVisualsResponse,
  GenerateSingleStationeryVisualRequest,
  GenerateSingleStationeryVisualResponse,
  GetStationeryResponse,
  GetStationeryVisualsResponse,
  SessionStateResponse,
  SessionHistoryResponse,
  ApiError
} from '../models/brand-api.interfaces';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BrandApiService {
  private http = inject(HttpClient);
  private api = environment.apiUrl;

  createSession(data: SessionRequest): Observable<BrandIdentityResponse> {
    return this.http.post<BrandIdentityResponse>(`${this.api}/brand/create`, data)
      .pipe(catchError(this.handleError));
  }

  regenerateColors(data: RegenerateColorsRequest): Observable<RegenerateColorsResponse> {
    return this.http.post<RegenerateColorsResponse>(`${this.api}/brand/regenerate-colors`, data)
      .pipe(catchError(this.handleError));
  }

  regenerateTypography(data: RegenerateTypographyRequest): Observable<RegenerateTypographyResponse> {
    return this.http.post<RegenerateTypographyResponse>(`${this.api}/brand/regenerate-typography`, data)
      .pipe(catchError(this.handleError));
  }

  generateLogo(data: GenerateLogoRequest): Observable<GenerateLogoResponse> {
    return this.http.post<GenerateLogoResponse>(`${this.api}/brand/generate-logo`, data)
      .pipe(catchError(this.handleError));
  }

  refineLogoPrompt(data: RefineLogoPromptRequest): Observable<RefineLogoPromptResponse> {
    return this.http.post<RefineLogoPromptResponse>(`${this.api}/brand/refine-logo-prompt`, data)
      .pipe(catchError(this.handleError));
  }

  editLogo(data: EditLogoRequest): Observable<EditLogoResponse> {
    return this.http.post<EditLogoResponse>(`${this.api}/brand/edit-logo`, data)
      .pipe(catchError(this.handleError));
  }

  generateStationeryVisuals(data: GenerateStationeryVisualsRequest): Observable<GenerateStationeryVisualsResponse> {
    return this.http.post<GenerateStationeryVisualsResponse>(`${this.api}/brand/generate-stationery-visuals`, data)
      .pipe(catchError(this.handleError));
  }

  generateSingleStationeryVisual(item_type: string, data: GenerateSingleStationeryVisualRequest): Observable<GenerateSingleStationeryVisualResponse> {
    return this.http.post<GenerateSingleStationeryVisualResponse>(`${this.api}/brand/generate-single-stationery-visual/${item_type}`, data)
      .pipe(catchError(this.handleError));
  }

  getStationery(session_id: string): Observable<GetStationeryResponse> {
    return this.http.get<GetStationeryResponse>(`${this.api}/brand/${session_id}/stationery`)
      .pipe(catchError(this.handleError));
  }

  getStationeryVisuals(session_id: string): Observable<GetStationeryVisualsResponse> {
    return this.http.get<GetStationeryVisualsResponse>(`${this.api}/brand/${session_id}/stationery/visuals`)
      .pipe(catchError(this.handleError));
  }

  getSessionState(session_id: string): Observable<SessionStateResponse> {
    return this.http.get<SessionStateResponse>(`${this.api}/brand/${session_id}/state`)
      .pipe(catchError(this.handleError));
  }

  getSessionHistory(session_id: string): Observable<SessionHistoryResponse> {
    return this.http.get<SessionHistoryResponse>(`${this.api}/brand/${session_id}/history`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any): Observable<never> {
    const apiError: ApiError = error.error;
    return throwError(() => apiError || { error: 'Unknown Error', detail: 'An unexpected error occurred' });
  }
}