import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroComponent } from './sections/hero.component';
import { FeaturesBarComponent } from './sections/features-bar.component';
import { MachinesShowcaseComponent } from './sections/machines-showcase.component';
import { WhyUsComponent } from './sections/why-us.component';
import { GlobalReachComponent } from './sections/global-reach.component';
import { TestimonialsComponent } from './sections/testimonials.component';
import { CtaBannerComponent } from './sections/cta-banner.component';

@Component({
  selector: 'app-home-page',
  imports: [HeroComponent, FeaturesBarComponent, MachinesShowcaseComponent, WhyUsComponent, GlobalReachComponent, TestimonialsComponent, CtaBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero /><app-features-bar /><app-machines-showcase /><app-why-us />
    <app-global-reach /><app-testimonials /><app-cta-banner />`,
})
export class HomePage {}
