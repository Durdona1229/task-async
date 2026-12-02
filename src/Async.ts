/*
Создайте функцию mock, которая принимает на вход аргумент number (количество миллисекунд) и возвращает Promise,
который завершится через заданное количество миллисекунд со значением, переданным в аргумент.
 */
export function mock(ms: number): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(ms);
        }, ms);
    });
}

/*
Перепишите функцию getData так, чтобы она выполнялась быстрее.
 */
export async function getData(): Promise<number[]> {
    // Запускаем все три таймера одновременно с помощью Promise.all
    const results = await Promise.all([mock(100), mock(200), mock(300)]);
    return results;
}

/*
Исправьте функцию catchException так, чтобы блок try/catch обрабатывал
завершенный с ошибкой Promise и возвращал текст ошибки.
 */
export async function catchException(): Promise<string | undefined> {
    try {
        // Используем await, чтобы ошибка (reject) попала в блок catch
        await Promise.reject(new Error('my error'));
    } catch (err) {
        // Проверяем тип, чтобы TypeScript не ругался
        if (err instanceof Error) {
            return err.message;
        }
        return 'Unknown error';
    }
}
