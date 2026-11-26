export type Address = {
  id: string;
  userID: string;
  fullName: string;
  phone: string;
  province: string;
  district: string | null;
  ward: string;
  street: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AddressInput = {
  fullName: string;
  phone: string;
  province: string;
  district?: string | null;
  ward: string;
  street: string;
  isDefault?: boolean;
};

export type UpdateAddressInput = Partial<Omit<AddressInput, 'isDefault'>>;
