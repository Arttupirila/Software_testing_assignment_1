import { divide } from '../src/calculator.js';

describe('divide', () => {
    it('divides two positive numbers', () => {
        expect(divide(6, 3)).toBe(2);
    
    });

    it('throws when inputs are not numbers', () => {
        expect(() => divide('2', 3)).toThrow('Both arguments must be numbers');
    });

    it('throws when input is NaN', () => {
        expect(() => divide(NaN, 15)).toThrow('Arguments cannot be NaN');
    });

    it('throws when dividing by zero', () => {
        expect(() => divide(5, 0)).toThrow('Division by zero is not allowed');
    });

    it('throws when less than two arguments', () => {
        expect(() => divide(5)).toThrow('Both arguments must be numbers');
    });
});
