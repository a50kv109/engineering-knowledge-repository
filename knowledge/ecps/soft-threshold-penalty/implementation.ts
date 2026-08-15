/**
 * Soft Threshold Penalty (ECP-001)
 * 
 * Описание: Минимальный строительный блок для вычисления мягкого штрафа.
 * Происхождение: Извлечено из Fe3uni Harmonic Analytics (как паттерн проектирования).
 * 
 * ВНИМАНИЕ: Оригинальная математическая формула из Fe3 не была 
 * предоставлена в исходном контексте, поэтому здесь приведена 
 * обобщенная (линейная) структурная реализация интерфейса.
 */

export interface PenaltyConfig {
    threshold: number;
    scalingFactor: number;
}

/**
 * Вычисляет мягкий штраф за превышение порога.
 * Возвращает 0, если значение в пределах нормы.
 */
export function applySoftThreshold(value: number, config: PenaltyConfig): number {
    if (value <= config.threshold) {
        return 0;
    }
    
    const excess = value - config.threshold;
    // Базовая реализация с линейным градиентом. 
    // В реальных системах (например, Fe3) может применяться 
    // квадратичная или экспоненциальная кривая (excess^2).
    return excess * config.scalingFactor;
}
