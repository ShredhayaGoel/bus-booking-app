import { Component, signal, Signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-to-do-app',
  imports: [FormsModule],
  templateUrl: './to-do-app.html',
  styleUrl: './to-do-app.css',
})
export class ToDoApp implements OnInit {
  // tasklist: itask[] = [];

  tasklist = signal<itask[]>([]);

  taskname: string = '';
  ngOnInit(): void {
    debugger;
    const locdata = localStorage.getItem('tasklist');
    if (locdata != null) {
      const parseddata = JSON.parse(locdata);
      this.tasklist.set(parseddata);
    }
  }
  createTask() {
    debugger;
    const taskobj = {
      taskstatus: false,
      taskname: this.taskname,
    } as itask;
    this.tasklist.update((oldlist) => [...oldlist, taskobj]);
    localStorage.setItem('tasklist', JSON.stringify(this.tasklist()));
  }
}
export interface itask {
  taskname: string;
  taskstatus: boolean;
}
