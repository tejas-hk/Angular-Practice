import { Component , signal, input , EventEmitter , Output} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child',
  styleUrl: './child.css',
  templateUrl: './child.html',
})
export class Child {
  name=input<string>();

@Output() notify = new EventEmitter<string>();

sendToParent() {
  this.notify.emit('Hello parent from child(event emitter)');
}

mess=signal('Hello parent from child(signal)');
updateMessage() {
  console.log('updated clicked');
  this.mess.set('Hello parent from child(signal) updated');
  console.log('mess updated to : ',this.mess());
}
}
