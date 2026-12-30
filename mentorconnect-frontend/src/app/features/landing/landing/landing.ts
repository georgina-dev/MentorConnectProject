import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Hero } from '../hero/hero';
import { OurCommunity } from '../our-community/our-community';
import { HowItWorks } from '../how-it-works/how-it-works';
import { FeaturedConnections } from '../featured-connections/featured-connections';
import { CallToAction } from '../call-to-action/call-to-action';
import { Footer } from '../footer/footer';

@Component({
  imports: [Navbar, Hero, OurCommunity, HowItWorks, FeaturedConnections, CallToAction, Footer],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing {}
