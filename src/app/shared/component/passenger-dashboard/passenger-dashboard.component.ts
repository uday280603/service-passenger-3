import { Component, OnInit } from '@angular/core';
import { Passengerservice } from '../../service/passenger.service';
import { Ipassenger } from '../../model/Ipassenger';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {

  checkInArr : Ipassenger[] = [];
  getAllPassengers : Ipassenger[] = []

  constructor(private _passengerService : Passengerservice) { }

  ngOnInit(): void {
    this.getAll()
  }

  getAll(){
    this._passengerService.fetchAll()
    .subscribe({
      next : data =>{
        this.getAllPassengers = data;
        this.getCheckInArr()

      }
    })
  }

  getCheckInArr(){
    this.checkInArr = this.getAllPassengers.filter(p => {
      return p.checkedIn
    })
  }

  getRemoveFlag(flag : boolean){
    this.getCheckInArr()

  }

  trackByFun(index :number , item  : Ipassenger){
    return item.id;
  }



}
