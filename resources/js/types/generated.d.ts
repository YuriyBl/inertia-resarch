declare namespace App.Services.Dto {
export type OfferDataDto = {
numberA: number;
numberB: number;
};
export type OfferDto = {
data: App.Services.Dto.OfferDataDto;
results: App.Services.Dto.OfferResultDto;
id: number;
name: string;
created_at: string | null;
updated_at: string | null;
};
export type OfferResultDto = {
sum: number;
};
}
