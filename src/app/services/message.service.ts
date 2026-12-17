import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { MessageType } from '../../enums/MessageType';

export interface ToastMessage {
  id: number;
  title: MessageType;
  text: string;
}

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private messagesSubject = new BehaviorSubject<ToastMessage[]>([]);
  public messages$: Observable<ToastMessage[]> =
    this.messagesSubject.asObservable();

  public showSuccess(text: string): void {
    this.addMessage(text, MessageType.Success);
  }

  public showError(text: string): void {
    this.addMessage(text, MessageType.Error);
  }

  public showInfo(text: string): void {
    this.addMessage(text, MessageType.Info);
  }

  public showWarning(text: string): void {
    this.addMessage(text, MessageType.Warn);
  }

  public closeMessage(id: number): void {
    const current = this.messagesSubject.getValue();
    this.messagesSubject.next(current.filter((msg) => msg.id !== id));
  }

  public addMessage(text: string, title: MessageType): void {
    const id = Date.now() + Math.random();
    const current = this.messagesSubject.getValue();
    this.messagesSubject.next([...current, { id, title, text }]);

    setTimeout(() => {
      this.closeMessage(id);
    }, 5000);
  }


  public showWarn(text: string): void {
    this.addMessage(text, MessageType.Warn);
  }

  public showError(text: string): void {
    this.addMessage(text, MessageType.Error);
  }

  public showSuccess(text: string): void {
    this.addMessage(text, MessageType.Success);
  }

  public showInfo(text: string): void {
    this.addMessage(text, MessageType.Info);
  }
}