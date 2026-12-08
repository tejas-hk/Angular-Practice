import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pipeConvert',
})
export class PipeConvertPipe implements PipeTransform {
  transform(amount: number , rate: number): number {
    return amount * rate;
  }
}
