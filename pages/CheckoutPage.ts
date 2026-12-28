import type { Page, Locator } from "@playwright/test";

export class CheckoutPage {
  readonly houseInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly pincodeInput: Locator;

  readonly cardNumberInput: Locator;
  readonly cardExpiryInput: Locator;
  readonly cardCvvInput: Locator;
  readonly cardNameInput: Locator;

  readonly termsCheckbox: Locator;
  readonly placeOrderButton: Locator;

  readonly prescriptionLink: Locator;
  readonly prescriptionFileInput: Locator;
  readonly prescriptionConsentCheckbox: Locator;
  readonly prescriptionSaveButton: Locator;
  readonly prescriptionDialogClose: Locator;

  readonly confirmationHeading: Locator;
  readonly trackOrderButton: Locator;

  constructor(private page: Page) {
    this.houseInput = page.getByTestId("checkout_house_input");
    this.cityInput = page.getByTestId("checkout_city_input");
    this.stateInput = page.getByTestId("checkout_state_input");
    this.pincodeInput = page.getByTestId("checkout_pincode_input");

    this.cardNumberInput = page.getByTestId("card_number_input");
    this.cardExpiryInput = page.getByTestId("card_expiry_input");
    this.cardCvvInput = page.getByTestId("card_cvv_input");
    this.cardNameInput = page.getByTestId("card_name_input");

    this.termsCheckbox = page.getByTestId("terms_checkbox");
    this.placeOrderButton = page.getByTestId(
      "checkout_place_order_button"
    );

    this.prescriptionLink = page.getByTestId(
      "checkout_prescription_link"
    );
    this.prescriptionFileInput = page.getByTestId("rx_file_input");
    this.prescriptionConsentCheckbox = page.getByTestId(
      "rx_consent_checkbox"
    );
    this.prescriptionSaveButton = page.getByTestId(
      "prescription_save_button"
    );
    this.prescriptionDialogClose = page.getByTestId(
      "prescription_dialog_close"
    );

    this.confirmationHeading = page.getByTestId("confirmation_heading");
    this.trackOrderButton = page.getByTestId("track_order_button");
  }

  async fillShippingDetails(
    house: string,
    city: string,
    state: string,
    pincode: string
  ) {
    await this.houseInput.fill(house);
    await this.cityInput.fill(city);
    await this.stateInput.fill(state);
    await this.pincodeInput.fill(pincode);
  }

  async fillPaymentDetails(
    cardNumber: string,
    expiry: string,
    cvv: string,
    cardName: string
  ) {
    await this.cardNumberInput.fill(cardNumber);
    await this.cardExpiryInput.fill(expiry);
    await this.cardCvvInput.fill(cvv);
    await this.cardNameInput.fill(cardName);
  }

  async acceptTerms() {
    await this.termsCheckbox.check();
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }

  async uploadPrescription(filePath: string) {
    await this.prescriptionLink.click();
    await this.prescriptionFileInput.setInputFiles(filePath);
    await this.prescriptionConsentCheckbox.check();
    await this.prescriptionSaveButton.click();
  }

  async closePrescriptionDialog() {
    await this.prescriptionDialogClose.click();
  }
}