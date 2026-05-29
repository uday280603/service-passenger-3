import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Ipassenger } from '../../model/Ipassenger';
import { Passengerservice } from '../../service/passenger.service';
import { SnackbarService } from '../../service/snackBar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {

  isInEditMode  : boolean = false;

  @Input() passObj!: Ipassenger;

  @ViewChild('passerngerName')passerngerName!: ElementRef

  constructor(private _passengerService : Passengerservice ,
     private _snackBar: SnackbarService ,
    private _matDialog : MatDialog
    ) { }


    @Output() emitREmoveFlag : EventEmitter<boolean> = new EventEmitter<boolean>()
  ngOnInit(): void {
  }

  onUpdate(){
    let val1 : string = this.passerngerName.nativeElement.value;
    if(val1.length > 0){
      this.passObj.fullname = this.passerngerName.nativeElement.value;
      this._passengerService.onUpdate(this.passObj)
      .subscribe({
        next: data =>{
          this._snackBar.openSnackBar(data.msg);
          this.isInEditMode =false;
          
        },
        error : err=>{
        this._snackBar.openSnackBar(err)
        }
      })
    }
  }

  onRemove(removeId : number){

    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure to remove the passenger with id ${removeId}..?`
    let matRef = this._matDialog.open(GetConfirmComponent,config);
    matRef.afterClosed().subscribe(getConfirm =>{
      if(getConfirm){
        this._passengerService.onRemove(removeId)
        .subscribe({
          next : data =>{
            this._snackBar.openSnackBar(data.msg)
            if(this.passObj.checkedIn){
              this.emitREmoveFlag.emit(true);
            }
          }
        })
      }

    })

  }

}
