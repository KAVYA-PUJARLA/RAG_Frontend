import { Component } from '@angular/core';
import { ChatService } from '../core/chat.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat',
  imports: [FormsModule,CommonModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent {
question = '';

  loading = false;

  messages: any[] = [];

  constructor(
    private chatService: ChatService
  ) {}

  send() {

    if (!this.question.trim()) {
      return;
    }

    this.messages.push({
      type: 'user',
      text: this.question
    });

    const userQuestion = this.question;

    this.question = '';

    this.loading = true;

    this.chatService
      .askQuestion(userQuestion)
      .subscribe({
        next: (response) => {

          this.messages.push({
            type: 'bot',
            text: response.answer[0].text,
            sources: response.sources
          });

          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
  }
}
