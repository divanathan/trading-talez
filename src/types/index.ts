export interface Trade {
    id: string;
    symbol: string;
    type: 'buy' | 'sell';
    quantity: number;
    price: number;
    total: number;
    date: string;
    notes?: string;
    timestamp: string;
}

export interface TradeFormData {
    symbol: string;
    type: 'buy' | 'sell';
    quantity: string;
    price: string;
    date: string;
    notes: string;
}

export interface TradeStats {
    totalTrades: number;
    totalInvested: number;
    totalReturns: number;
    netPosition: number;
    buyCount: number;
    sellCount: number;
}

export interface FirebaseResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
}

export interface TradeFormProps {
    trade?: Trade | null;
    onSubmit: (data: Omit<Trade, 'id' | 'timestamp'>) => Promise<FirebaseResponse>;
    onCancel: () => void;
}

export interface TradeListProps {
    trades: Trade[];
    onEdit: (trade: Trade) => void;
    onDelete: (id: string) => void;
}

export interface DashboardProps {
    stats: TradeStats;
}

export interface LoadingSpinnerProps {
    size?: 'small' | 'medium' | 'large';
    text?: string;
}