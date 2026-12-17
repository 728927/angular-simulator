import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { MessageService, ToastMessage } from '../../services/message.service';
import { MessageType } from '../../../enums/MessageType';

@Component({
  selector: 'app-message',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.scss'],
})
export class MessageComponent {
  public readonly MessageType = MessageType;
  public messages$: Observable<ToastMessage[]>;

  constructor(private messageService: MessageService) {
    this.messages$ = this.messageService.messages$;
  }

  public closeMessage(id: number): void {
    this.messageService.closeMessage(id);
  }
}
