/**
 * Giữ liền mạch các cụm từ tiếng Việt thường bị trình duyệt ngắt xuống dòng vô lý
 * (VD: "Chi 2", "Phái 4", "Họ Lê Văn", "Tháng 10", "Đời 14", "An Lợi", "Quảng Trị"...).
 */
export function keepVietnamesePhrasesTogether(text: string): string {
  if (!text) return text;
  return text
    .replace(/\b(Chi)\s+(\d+)\b/gi, '$1\u00A0$2')
    .replace(/\b(Phái)\s+(\d+)\b/gi, '$1\u00A0$2')
    .replace(/\b(Tháng)\s+(\d+|Giêng|Chạp)\b/gi, '$1\u00A0$2')
    .replace(/\b(Đời)\s+(thứ\s+)?(\d+)\b/gi, (_m, p1, p2, p3) =>
      p2 ? `${p1}\u00A0thứ\u00A0${p3}` : `${p1}\u00A0${p3}`
    )
    .replace(/\b(Họ)\s+(Lê)\s+(Văn)\b/gi, '$1\u00A0$2\u00A0$3')
    .replace(/\b(Lê)\s+(Văn)\b/gi, '$1\u00A0$2')
    .replace(/\b(An)\s+(Lợi)\b/gi, '$1\u00A0$2')
    .replace(/\b(Triệu)\s+(Bình|Độ|Phong)\b/gi, '$1\u00A0$2')
    .replace(/\b(Quảng)\s+(Trị)\b/gi, '$1\u00A0$2')
    .replace(/\b(Cồn)\s+(Giữa)\b/gi, '$1\u00A0$2')
    .replace(/\b(Âm)\s+(lịch)\b/gi, '$1\u00A0$2');
}
