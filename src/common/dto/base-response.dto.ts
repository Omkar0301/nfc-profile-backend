export class BaseResponseDto<T> {
  success: boolean;
  data: T;
  message?: string;

  constructor(partial: Partial<BaseResponseDto<T>>) {
    Object.assign(this, {
      success: true,
      message: 'Operation completed successfully',
      ...partial,
    });
  }
}

export class ErrorResponseDto {
  success: boolean;
  message: string;
  error?: any;
  statusCode?: number;

  constructor(partial: Partial<ErrorResponseDto>) {
    Object.assign(this, {
      success: false,
      statusCode: 500,
      ...partial,
    });
  }
}
