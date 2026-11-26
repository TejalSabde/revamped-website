
import { Component } from '@angular/core';

const menuItems = [
  {
    category: 'Shawarmas',
    name: 'Peri Peri Chicken Shawarma',
    type: 'non-veg',
    desc: 'Spicy peri peri chicken with fresh veggies & sauce',
    image: 'https://res.cloudinary.com/dcksetrok/image/upload/f_auto,q_auto,w_600,c_fill/v1779120041/peri_peri_chicken_shawarma.jpg'
  },
  {
    category: 'Salads',
    name: 'Turkish Chicken Salad',
    type: 'non-veg',
    desc: 'Turkish-style chicken with fresh veggies & herbs',
    image: 'https://res.cloudinary.com/dcksetrok/image/upload/f_auto,q_auto,w_600,c_fill/v1777469199/Turkish_Chicken_Salad_nukbrj.jpg'
  },
  {
    category: 'Platters',
    name: 'Chicken Hummus Platter',
    type: 'non-veg',
    desc: 'Juicy chicken served with hummus, pita & sides',
    image: 'https://res.cloudinary.com/dcksetrok/image/upload/f_auto,q_auto,w_600,c_fill/v1777469199/Chicken_Hummus_Platter_b3afwo.jpg'
  },
  {
    category: 'Grillers',
    name: 'Tandoori Chicken Griller',
    type: 'non-veg',
    desc: 'Smoky tandoori chicken',
    image: 'https://res.cloudinary.com/dcksetrok/image/upload/f_auto,q_auto,w_600,c_fill/v1777468917/Tandoori_Chicken_Griller_1_vjtghe.jpg'
  },
  {
    category: 'Rice Bowls',
    name: 'BBQ Chicken Rice Bowl',
    type: 'non-veg',
    desc: 'Rice bowl with smoky BBQ chicken',
    image: 'https://res.cloudinary.com/dcksetrok/image/upload/f_auto,q_auto,w_600,c_fill/v1777468917/BBQ_Chicken_Rice_Bowl_1_zqdmpk.jpg'
  },
  {
    category: 'Subs',
    name: 'BBQ Chicken Sub',
    type: 'non-veg',
    desc: 'Sub with flavorful BBQ chicken',
    image: 'https://res.cloudinary.com/dcksetrok/image/upload/v1777469314/BBQ_Chicken_Sub_n12dbe.jpg'
  },
  {
    category: 'Open Shawarmas',
    name: 'Open Chicken Tikka Shawarma',
    type: 'non-veg',
    desc: 'Smoky chicken tikka shawarma served open with fresh veggies and tangy sauce',
    image: 'https://res.cloudinary.com/dcksetrok/image/upload/f_auto,q_auto,w_600,c_fill/v1777469374/Open_Chicken_Tikka_Shawarma_bufngn.jpg'
  },
  {
    category: 'Shawarmazza',
    name: 'Chicken Teriyaki Pizza',
    type: 'non-veg',
    desc: 'Delicious chicken teriyaki pizza with rich sauce and toppings',
    image: 'https://res.cloudinary.com/dcksetrok/image/upload/f_auto,q_auto,w_600,c_fill/v1777469513/Chicken_Teriyaki_Pizza_ke7dw9.jpg'
  }
];

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {

  isMobile = window.innerWidth <= 767;

  categories: string[] = [
    'Shawarmas',
    'Salads',
    'Platters',
    'Grillers',
    'Rice Bowls',
    'Subs',
    'Open Shawarmas',
    'Shawarmazza'
  ];

  selectedFoodType: string = 'all';

  /**
   * Returns one representative image for each category.
   * Uses the first existing product image in that category.
   */
  categoryImage(category: string): string {
    const item = menuItems.find(
      product => product.category === category
    );

    return item?.image || '';
  }

  /**
   * Returns all products belonging to a category.
   * The food-type filter is applied in the HTML.
   */
  getItemsForCategory(category: string) {
    return menuItems.filter(
      item => item.category === category
    );
  }

  /**
   * Number of products in each category.
   */
  getCategoryCount(category: string): number {
    return this.getItemsForCategory(category).length;
  }

  /**
   * Number of products visible after applying the food filter.
   */
  getVisibleCategoryCount(category: string): number {
    return this.getItemsForCategory(category).filter(item =>
      this.selectedFoodType === 'all' ||
      item.type === this.selectedFoodType
    ).length;
  }

  /**
   * Generates a safe, consistent section ID.
   * Example: Rice Bowls -> category-rice-bowls
   */
  categoryId(category: string): string {
    return 'category-' +
      category.toLowerCase().replace(/\s+/g, '-');
  }

  /**
   * Scrolls to the selected category's products.
   */
  scrollToCategory(category: string): void {
    const section = document.getElementById(
      this.categoryId(category)
    );

    section?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  /**
   * Scrolls back to the category cards.
   */
  scrollToCategories(): void {
    document.getElementById('menuCategories')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
  }

  selectFoodType(type: string): void {
    this.selectedFoodType = type;
  }
}
