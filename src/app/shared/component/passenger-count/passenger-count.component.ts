import { Component, Input, OnInit } from '@angular/core';
import { Ipassenger } from '../../model/Ipassenger';

@Component({
  selector: 'app-passenger-count',
  templateUrl: './passenger-count.component.html',
  styleUrls: ['./passenger-count.component.scss']
})
export class PassengerCountComponent implements OnInit {

  @Input()  totalCheckInArr !: number;
  @Input() totalPsssengerArr !: number;

  constructor() { }

  ngOnInit(): void {
  }

}
