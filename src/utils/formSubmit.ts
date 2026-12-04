export interface FormSubmitPayload {
  subject: string;
  fullName: string;
  studentId: string;
  email: string;
  phone: string;
  participationType: string;
  message?: string;
}

export interface FormSubmitResult {
  sentRemote: boolean;
}

export async function submitToReceiverEmail(
  receiverEmail: string,
  payload: FormSubmitPayload
): Promise<FormSubmitResult> {
  const target = receiverEmail.trim();
  if (!target || target.includes('example.com')) {
    return { sentRemote: false };
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: payload.subject,
        _template: 'table',
        'Họ và tên': payload.fullName,
        MSSV: payload.studentId,
        Email: payload.email,
        'Số điện thoại': payload.phone,
        'Hình thức tham gia': payload.participationType,
        'Lời nhắn': payload.message || '(Không có)',
      }),
    });

    if (!response.ok) {
      return { sentRemote: false };
    }

    const data = (await response.json()) as { success?: string | boolean };
    return { sentRemote: data.success === 'true' || data.success === true };
  } catch {
    return { sentRemote: false };
  }
}
