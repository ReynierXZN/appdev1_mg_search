import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  searchTerm: string = '';
  theme: string = 'default';

  items = [
    {
      title: 'Official Calamity Mod Wiki',
      url: 'https://calamitymod.wiki.gg',
      domain: 'wiki.gg',
      favicon: 'https://calamitymod.wiki.gg/favicon.ico',
      description: 'The Calamity Mod is a large content mod for Terraria which adds many hours of endgame content and dozens of enemies and bosses dispersed throughout the vanilla game\'s progression.'
    },
    {
      title: 'Boss Progression Guide',
      url: 'https://calamitymod.wiki.gg/wiki/Guide:Class_setups',
      domain: 'wiki.gg',
      favicon: 'https://calamitymod.wiki.gg/favicon.ico',
      description: 'Step-by-step boss progression in Terraria Calamity, from Desert Scourge to Supreme Calamitas.'
    },
    {
      title: 'Weapons & Armor',
      url: 'https://calamitymod.wiki.gg/wiki/Weapons',
      domain: 'wiki.gg',
      favicon: 'https://calamitymod.wiki.gg/favicon.ico',
      description: 'A full list of Calamity Mod weapons, armor sets, and accessories for every stage of the game.'
    },
    {
      title: 'Download Calamity Mod',
      url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=2824688072',
      domain: 'steamcommunity.com',
      favicon: 'https://store.cloudflare.steamstatic.com/public/shared/images/favicons/store_favicon.ico',
      description: 'Get the Calamity Mod on Steam Workshop and enhance your Terraria gameplay experience.'
    },
    {
      title: 'Portal on Steam',
      url: 'https://store.steampowered.com/app/400/Portal/',
      domain: 'steampowered.com',
      favicon: 'https://store.cloudflare.steamstatic.com/public/shared/images/favicons/store_favicon.ico',
      description: 'Buy and play Portal, Valve’s award-winning puzzle-platformer featuring GLaDOS and the portal gun.'
    },
    {
      title: 'Portal 2 on Steam',
      url: 'https://store.steampowered.com/app/620/Portal_2/',
      domain: 'steampowered.com',
      favicon: 'https://store.cloudflare.steamstatic.com/public/shared/images/favicons/store_favicon.ico',
      description: 'Portal 2 expands the original with new puzzles, co-op mode, and even more dark humor from GLaDOS.'
    },
    {
      title: 'The Cake is a Lie – Portal Meme Origins',
      url: 'https://knowyourmeme.com/memes/the-cake-is-a-lie',
      domain: 'knowyourmeme.com',
      favicon: 'https://knowyourmeme.com/favicon.ico',
      description: 'Learn about the origins of the iconic “The Cake is a Lie” meme from Portal.'
    },
    {
      title: 'Portal Cake Recipe (Nerdy Nummies)',
      url: 'https://rosannapansino.com/blogs/recipes/portal-cake',
      domain: 'rosannapansino.com',
      favicon: 'https://rosannapansino.com/favicon.ico',
      description: 'Bake the famous Black Forest cake from Portal with this detailed recipe by Rosanna Pansino.'
    },
    {
      title: 'Instructables: Make Your Own Portal Cake',
      url: 'https://www.instructables.com/Portal-Cake/',
      domain: 'instructables.com',
      favicon: 'https://www.instructables.com/favicon.ico',
      description: 'Step-by-step guide to recreate the Portal cake at home with cherries, chocolate, and whipped cream.'
    },
    {
      title: 'Portal Wiki – Weighted Companion Cube',
      url: 'https://theportalwiki.com/wiki/Companion_Cube',
      domain: 'theportalwiki.com',
      favicon: 'https://theportalwiki.com/favicon.ico',
      description: 'Everything you need to know about the Weighted Companion Cube from the Portal universe.'
    }
  ];

  get filteredItems() {
    const q = this.searchTerm.toLowerCase();
    return this.items.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.url.toLowerCase().includes(q)
    );
  }

  toggleTheme() {
    if (this.theme === 'default') {
      this.theme = 'catppuccin';
    } else {
      this.theme = 'default';
    }
    document.body.className = this.theme; // apply theme class to <body>
  }
}
