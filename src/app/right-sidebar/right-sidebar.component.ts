import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-right-sidebar',
  templateUrl: './right-sidebar.component.html',
  styleUrls: ['./right-sidebar.component.css']
})
export class RightSidebarComponent implements OnInit {
  startDate=new Date("2026-07-09");
  daysAgo: string = " ";
  constructor() { 
    
  }
    
  ngOnInit(): void {
    this.updateDaysAgo();
  
  }
  updateDaysAgo() {
    const currentDate = new Date();
    const timeDiff = currentDate.getTime() - this.startDate.getTime();
    const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
    this.daysAgo = daysDiff === 0 ? 'Today' : daysDiff === 1 ? '1 day ago' : `${daysDiff} days ago`;
  
  }

}
