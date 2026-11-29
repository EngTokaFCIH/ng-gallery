import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  images: string[] = [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.jpg',
    '7.jpg',
    '8.jpg',
    '9.jpg',
    '10.jpg',
    '11.jpg',
    '12.jpg',
  ];

  // popup : HTMLElement | null = null;
  popup!: HTMLElement;
  popupImgEle!: HTMLImageElement;

  currentImgIndex: number = 0;

  imageNumber: string = '';
  lastImageNumber: string = '';

  timer: any;

  isZoomed: boolean = false;

  openPopup(popup: HTMLElement, popupImg: HTMLImageElement, currentImg: HTMLImageElement) {
    this.popup = popup;
    popup.classList.add('active');
    setTimeout(function () {
      popup.classList.add('show');
    }, 1);

    this.popupImgEle = popupImg;

    this.currentImgIndex = Number(currentImg.getAttribute('data-index'));

    this.updateImg(currentImg.src);

    this.isZoomed = false;
    this.imageNumber = '';
    this.lastImageNumber = '';
  }

  closePopup(popup: HTMLElement) {
    this.popup.classList.remove('show');
    setTimeout(() => {
      this.popup.classList.remove('active');
    }, 500);

    clearTimeout(this.timer);
    this.isZoomed = false;
    this.imageNumber = '';
    this.lastImageNumber = '';
  }

  stop(e: Event) {
    e.stopPropagation();
  }

  isExpanded: boolean = false;

  expand() {
    this.isExpanded = !this.isExpanded;
  }

  updateImg(src: string) {
    if (this.popupImgEle instanceof HTMLImageElement) {
      this.popupImgEle.src = src;
    }
  }

  nextImg() {
    this.currentImgIndex = ++this.currentImgIndex % this.images.length;
    let newImg = this.images[this.currentImgIndex],
      newSrc = `assets/Images/${newImg}`;
    this.popupImgEle.src = newSrc;

    this.isZoomed = false;
    this.popupImgEle.classList.remove('zoom');
  }

  prevImg() {
    this.currentImgIndex = (--this.currentImgIndex + this.images.length) % this.images.length;
    let newImg = this.images[this.currentImgIndex],
      newSrc = `assets/Images/${newImg}`;
    this.popupImgEle.src = newSrc;

    this.isZoomed = false;
    this.popupImgEle.classList.remove('zoom');
  }

  changeImg(index: number) {
    this.currentImgIndex = index;
    let newSrc = this.images[this.currentImgIndex];
    this.updateImg(`assets/Images/${newSrc}`);
  }

  zoom() {
    this.isZoomed = true;
    this.popupImgEle.classList.add('zoom');
  }

  shakePopup() {
    this.popupImgEle.classList.remove('shake');

    setTimeout(() => {
      this.popupImgEle.classList.add('shake');

      setTimeout(() => {
        this.popupImgEle.classList.remove('shake');
      }, 500);
    }, 10);
  }

  @HostListener('document:keyup.escape')
  handleEscape() {
    if (this.popup?.classList.contains('active')) {
      this.closePopup(this.popup);
    }
  }

  @HostListener('document:keyup', ['$event'])
  handleKeyBoard(event: KeyboardEvent) {
    if (!this.popup?.classList.contains('active')) {
      return;
    }

    // next-img
    if (event.key == 'ArrowRight') {
      this.nextImg();
    }

    // prev-img
    else if (event.key == 'ArrowLeft') {
      this.prevImg();
    }
  }
}
