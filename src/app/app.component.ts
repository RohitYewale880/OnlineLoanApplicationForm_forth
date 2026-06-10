import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'OnlineLoanApplicationForm_forth';
  @ViewChild('loanForm') loanForm! : NgForm

  onSubmit(){
    if(this.loanForm.invalid){
      this.loanForm.control.markAllAsTouched()
    }else{
      this.loanForm.reset()
      alert(`The form is valid now save the data...`)
    }
  }
}
