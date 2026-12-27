/** Khóa của một câu trong kết quả explainExam. Tách riêng để trang đề không phải tải cả kho giải thích. */
export const explainKey = (exerciseId: string, itemId: string) => `${exerciseId}/${itemId}`;
