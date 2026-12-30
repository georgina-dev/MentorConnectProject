import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../landing/navbar/navbar';

@Component({
  imports: [RouterLink, Navbar],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {}
