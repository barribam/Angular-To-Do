import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-todolist',
  imports: [FormsModule, CommonModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})

export class Todolist {

  taskArray = [{taskName: 'Sample Task', isDone: false}];

  onSubmit(form: NgForm) {
    console.log(form);
    this.taskArray.push({taskName: form.controls['task'].value,
      isDone: false});

    form.resetForm();
  }

  onDelete(index: number) {
    this.taskArray.splice(index, 1);
  }

  onCheck(index: number) {
    this.taskArray[index].isDone = !this.taskArray[index].isDone;
  }
}
