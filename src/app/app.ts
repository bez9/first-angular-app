import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('欢迎来到我的应用');
  protected readonly description = signal('这是一个可以动态加载内容的页面');

  updateTitle(newTitle: string) {
    this.title.set(newTitle);
  }

  updateDescription(newDescription: string) {
    this.description.set(newDescription);
  }
}
