import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: 'img[authToken]'
})
export class ImgAuthTokenDirective {

  @Input() authToken: string;

  constructor(private elementRef: ElementRef<HTMLImageElement>, private http: HttpClient) {}

  ngOnInit() {
    this.addAuthToken();
  }

  private addAuthToken() {
    const imgElement = this.elementRef.nativeElement;
     // Create headers with the authorization token
     const headers = new HttpHeaders().set('Authorization', `Bearer ${this.authToken}`);

     // Fetch the image data using HttpClient
     this.http.get(imgElement.src, { responseType: 'blob', headers: headers })
       .subscribe(blob => {
         // Create a blob URL for the fetched image blob
         const blobUrl = URL.createObjectURL(blob);
         // Update the src attribute with the blob URL
         imgElement.src = blobUrl;
       }, error => {
         console.error('Error fetching image:', error);
       });
  }
}
