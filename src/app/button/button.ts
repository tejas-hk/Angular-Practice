import { Component , input, output} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button',
  styleUrl: './button.css',
  templateUrl: './button.html',
})
export class Button {
  label=input<string>();
  clicked=output<string>(); 
  onClick() {
    console.log('Card button clicked(child)');
    this.clicked.emit('Button clicked!');
  }
}
