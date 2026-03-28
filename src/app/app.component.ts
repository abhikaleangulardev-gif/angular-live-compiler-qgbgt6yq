import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  QueryList,
  VERSION,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { from, of } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit, AfterViewInit {
  // Viewchild:-

  @ViewChild('firstname') firstname!: ElementRef;
  @ViewChild('middlename') middlename!: ElementRef;
  @ViewChild('lastname') lastname!: ElementRef;
  myFullName: string = '';

  // viewChildren:-
  @ViewChildren('myName') myName!: QueryList<ElementRef>;

  myFullPersonName: string = '';

  // ngModel:-
  myFirstName: string = '';
  myMiddleName: string = '';
  myLastName: string = '';

  // ngModel and ngModelChange:-
  passengerfirstname: string = '';
  passengermiddlename: string = '';
  passengerlastname: string = '';

  passengerFullName: string = '';

  // Form
  myReactiveForm!: FormGroup;

  ngOnInit() {
    // console.log('myFirstName : ', this.myFirstName);
    // console.log('myMiddleName : ', this.myMiddleName);
    // console.log('myLastName : ', this.myLastName);

    // initialReactiveForm in Valuechange:-
    this.initialReactiveForm();

    this.myReactiveForm
      .get('firstname')
      ?.valueChanges.pipe(debounceTime(300))
      .subscribe((_firstname) => {
        console.log('firstname : ', _firstname);
        this.getAllInputControlValue();
      });

    this.myReactiveForm
      .get('middlename')
      ?.valueChanges.pipe(debounceTime(300))
      .subscribe((_middlename) => {
        console.log('middlename : ', _middlename);
        this.getAllInputControlValue();
      });

    this.myReactiveForm
      .get('lastname')
      ?.valueChanges.pipe(debounceTime(300))
      .subscribe((_lastname) => {
        console.log('lastname : ', _lastname);
        this.getAllInputControlValue();
      });
  }

  // ngModel:-
  get myStudentName() {
    return (
      this.myFirstName + ' ' + this.myMiddleName + ' ' + this.myLastName.trim()
    );
  }

  // ngModel And ngModelChange:-
  updateFullName() {
    this.passengerFullName =
      this.passengerfirstname +
      ' ' +
      this.passengermiddlename +
      ' ' +
      this.passengerlastname;
  }

  // viewchild and viewChildren:-

  ngAfterViewInit() {
    console.log('firstname : ', this.firstname.nativeElement.value);
    console.log('middlename : ', this.middlename.nativeElement.value);
    console.log('lastname : ', this.lastname.nativeElement.value);
  }

  onViewChildClick() {
    const firstname = this.firstname.nativeElement.value;
    const middlename = this.middlename.nativeElement.value;
    const lastname = this.lastname.nativeElement.value;

    const fullname = `${firstname} ${middlename} ${lastname}`;

    setTimeout(() => {
      this.myFullName = fullname;
    }, 2000);
  }

  onViewChildrenClick() {
    const result = this.myName.map((element) => element.nativeElement.value);

    this.myFullPersonName = result.join(' ');
  }

  // initialReactiveForm()

  initialReactiveForm() {
    this.myReactiveForm = new FormGroup({
      firstname: new FormControl(''),
      middlename: new FormControl(''),
      lastname: new FormControl(''),
      fullname: new FormControl(''),
    });
  }

  // getAllInputControlValue:-

  getAllInputControlValue() {
    const firstname = this.myReactiveForm.get('firstname').value;
    const middlename = this.myReactiveForm.get('middlename').value;
    const lastname = this.myReactiveForm.get('lastname').value;

    const fullname = `${firstname} ${middlename} ${lastname}`;

    this.myReactiveForm.get('fullname').setValue(fullname);
  }

  // trigger all form control result:-
  getFormControlsResult() {
    const firstname = this.myReactiveForm.get('firstname').value;
    const middlename = this.myReactiveForm.get('middlename').value;
    const lastname = this.myReactiveForm.get('lastname').value;

    const fullname = `${firstname} ${middlename} ${lastname}`;

    this.myReactiveForm.get('fullname').setValue(fullname);
  }

  // input event:-
  myGuideFirstName: string = '';
  myGuideMiddleName: string = '';
  myGuideLastName: string = '';

  myGuideFullName: string = '';
  onAllInput(event: Event, type: string) {
    const result = (event.target as HTMLInputElement).value;

    if (type === 'first') {
      this.myGuideFirstName = result;
    } else if (type === 'middle') {
      this.myGuideMiddleName = result;
    } else if (type === 'last') {
      this.myGuideLastName = result;
    }

    this.myGuideFullName = `${this.myGuideFirstName} ${this.myGuideMiddleName} ${this.myGuideLastName}`;

    // or

    // const result = (event.target as HTMLInputElement).value;

    // const myObservable = of(result);

    // myObservable.subscribe((_resp: any) => {
    //   console.log(_resp);

    //   if (type === 'first') {

    //     setTimeout(() => (this.myGuideFirstName = _resp), 200);

    //   } else if (type === 'middle') {

    //     setTimeout(() => (this.myGuideMiddleName = _resp), 200);

    //   } else if (type === 'last') {

    //     setTimeout(() => (this.myGuideLastName = _resp), 200);

    //   }

    //   this.myGuideFullName = `${this.myGuideFirstName} ${this.myGuideMiddleName} ${this.myGuideLastName}`;
    // });
  }

  // keyup.enter event

  myPatientfirstname: string = '';
  myPatientmiddlename: string = '';
  myPatientlastname: string = '';

  myPatientfullname: string = '';

  onEnterAllInputResult(event: Event, type: string) {
    //  const result = (event.target as HTMLInputElement).value;

    //  console.log(result);
    //  console.log(type);

    //  if(type === 'first'){
    //   this.myPatientfirstname = result;
    //  }else  if(type === 'middle'){
    //   this.myPatientmiddlename = result;
    //  }else  if(type === 'last'){
    //   this.myPatientlastname = result;
    //  }

    //  this.myPatientfullname = `${this.myPatientfirstname} ${this.myPatientmiddlename} ${this.myPatientlastname}`;

    // or
    const result = (event.target as HTMLInputElement).value;

    const myObservable = of(result);

    myObservable.subscribe((_resp: any) => {
      console.log(_resp);

      if (type === 'first') {

        this.myPatientfirstname = _resp;

      } else if (type === 'middle') {

        this.myPatientmiddlename = _resp;

      } else if (type === 'last') {

        this.myPatientlastname = _resp;

      }

      this.myPatientfullname = `${this.myPatientfirstname} ${this.myPatientmiddlename} ${this.myPatientlastname}`;
    });
  }

  // keydown.tab:-
  myUserfirstname:string = '';
  myUsermiddlename:string = '';
  myUserlastname:string = '';

  myUserFullName:string = '';

  onTabAllInputResult(event: Event, type: string){
      const result = (event.target as HTMLInputElement).value;

     console.log(result);
     console.log(type);

     if(type === 'first'){
      this.myUserfirstname = result;
     }else  if(type === 'middle'){
      this.myUsermiddlename = result;
     }else  if(type === 'last'){
      this.myUserlastname = result;
     }

     this.myUserFullName = `${this.myUserfirstname} ${this.myUsermiddlename} ${this.myUserlastname}`
  }
}
