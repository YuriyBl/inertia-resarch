export interface CalculationRequest {
    numberA: number;
    numberB: number;
}

export interface CalculationResponse {
    sum: number;
    numberA: number;
    numberB: number;
}

export interface UpdateOfferRequest {
    name: string;
    data: {
        numberA: number;
        numberB: number;
    };
    results: {
        sum: number;
    };
}

export interface CreateOfferRequest {
    name: string;
    data: {
        numberA: number;
        numberB: number;
    };
    results: {
        sum: number;
    };
}

export const calculateNumbers = async (data: CalculationRequest): Promise<CalculationResponse> => {
    const response = await fetch('/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error('Calculation failed');
    }

    return response.json();
};

export const createOffer = async (data: CreateOfferRequest): Promise<{ message: string; offer: any }> => {
    const response = await fetch('/offers', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error('Creation failed');
    }

    return response.json();
};

export const updateOffer = async (id: number, data: UpdateOfferRequest): Promise<{ message: string }> => {
    const response = await fetch(`/offers/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error('Update failed');
    }

    return response.json();
};

export const deleteOffer = async (id: number): Promise<{ message: string }> => {
    const response = await fetch(`/offers/${id}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
        },
    });

    if (!response.ok) {
        throw new Error('Delete failed');
    }

    return response.json();
};
