import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('欢迎来到我的应用');
  protected readonly description = signal('这是一个可以动态加载内容的页面');
  protected readonly currentDateTime = signal('');
  private intervalId?: number;

  ngOnInit() {
    this.updateDateTime();
    this.intervalId = window.setInterval(() => {
      this.updateDateTime();
    }, 1000);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private updateDateTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });
    const timeStr = now.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    this.currentDateTime.set(`${dateStr} ${timeStr}`);
  }

  updateTitle(newTitle: string) {
    this.title.set(newTitle);
  }

  updateDescription(newDescription: string) {
    this.description.set(newDescription);
  }
}
