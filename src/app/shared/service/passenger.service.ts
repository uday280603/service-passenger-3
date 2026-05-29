import { Inject, Injectable } from '@angular/core';
import { Ipassenger, Ires } from '../model/Ipassenger';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Passengerservice {
  passengerArray: Ipassenger[] = [
    {
      id: 1,
      fullname: 'Stephen',
      checkedIn: true,
      checkInDate: 1490742000000,
      children: null,
    },
    {
      id: 2,
      fullname: 'Rose',
      checkedIn: false,
      checkInDate: null,
      children: [
        { name: 'Ted', age: 12 },
        { name: 'Chloe', age: 7 },
      ],
    },
    {
      id: 3,
      fullname: 'John Smith',
      checkedIn: true,
      checkInDate: 1491000000000,
      children: null,
    },
    {
      id: 4,
      fullname: 'Priya Sharma',
      checkedIn: true,
      checkInDate: 1491500000000,
      children: [
        { name: 'Aryan', age: 9 },
        { name: 'Sneha', age: 5 },
      ],
    },
    {
      id: 5,
      fullname: 'Carlos Mendes',
      checkedIn: false,
      checkInDate: null,
      children: null,
    },
  ];

  fetchAll() : Observable<Ipassenger[]>{
    return of(this.passengerArray);
  }

  onUpdate(updatedObj  : Ipassenger) : Observable<Ires<Ipassenger>>{

    let GETINDEX = this.passengerArray.findIndex(p => p.id === updatedObj.id);
    this.passengerArray[GETINDEX] = updatedObj;
    return of({
      msg : `The passenger with id ${updatedObj.id} is Updated Successfully...!`,
      data : updatedObj
    })
  }


  onRemove(removeId : number) : Observable<Ires<Ipassenger>>{
      let GETINDEX = this.passengerArray.findIndex(p => p.id === removeId);
      let arr = this.passengerArray.splice(GETINDEX,1);
      return of({
        msg : `The Passenger with id ${removeId } is removed Successfully...!`,
        data : arr[0]
      })
  }
}
