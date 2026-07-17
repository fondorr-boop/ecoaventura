import { Component, OnInit, inject } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { AlertController } from '@ionic/angular';
import { ItemReorderEventDetail } from '@ionic/angular';

interface Item {
  id: number;
  name: string;
  packed: boolean;
}

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {
  items: Item[] = [];
  newItemName: string = '';
  reorderEnabled: boolean = false;

  private storage = inject(Storage);
  private alertController = inject(AlertController);

  async ngOnInit() {
    await this.storage.create();
    this.loadItems();
  }

  async loadItems(event?: any) {
    const storedItems = await this.storage.get('equipaje');
    if (storedItems) {
      this.items = storedItems;
    }
    if (event) {
      event.target.complete();
    }
  }

  async addItem() {
    if (this.newItemName.trim() === '') return;
    
    const newItem: Item = {
      id: Date.now(),
      name: this.newItemName.trim(),
      packed: false
    };
    
    this.items.push(newItem);
    this.newItemName = '';
    await this.saveItems();
  }

  async togglePacked(item: Item) {
    item.packed = !item.packed;
    await this.saveItems();
  }

  async deleteItem(item: Item) {
    this.items = this.items.filter(i => i.id !== item.id);
    await this.saveItems();
  }

  async editItem(item: Item) {
    const alert = await this.alertController.create({
      header: 'Editar Ítem',
      inputs: [
        {
          name: 'name',
          type: 'text',
          value: item.name,
          placeholder: 'Nombre del ítem'
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Guardar',
          handler: async (data) => {
            if (data.name && data.name.trim() !== '') {
              item.name = data.name.trim();
              await this.saveItems();
            }
          }
        }
      ]
    });

    await alert.present();
  }

  handleReorder(ev: CustomEvent<ItemReorderEventDetail>) {
    // Reorder array
    const itemMove = this.items.splice(ev.detail.from, 1)[0];
    this.items.splice(ev.detail.to, 0, itemMove);
    ev.detail.complete();
    this.saveItems();
  }

  toggleReorder() {
    this.reorderEnabled = !this.reorderEnabled;
  }

  async saveItems() {
    await this.storage.set('equipaje', this.items);
  }
}
