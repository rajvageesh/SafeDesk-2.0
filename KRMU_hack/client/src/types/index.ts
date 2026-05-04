
export type UserRole = 'employee' | 'dsw' | 'admin';
export type ComplaintStatus = 'Submitted' | 'Under Review' | 'Inquiry' | 'Resolved' | 'Closed';
export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type IncidentType =
    | 'ACADEMIC'
    | 'HOSTEL'
    | 'INFRASTRUCTURE'
    | 'ADMIN'
    | 'FACULTY'
    | 'GENERAL'
    | 'POSH';

export interface User {
    id: string;
    email: string;
    role: UserRole;
    organizationId: string;
    displayName?: string;
}

export interface Complaint {
    _id: string;
    organizationId: string;
    caseId: string;
    isAnonymous: boolean;
    incidentType: IncidentType;
    isSensitive: boolean;
    incidentDate: string;
    incidentTime?: string;
    location: string;
    description: string;
    accusedRole?: string;
    accusedDepartment?: string;
    status: ComplaintStatus;
    severityLevel: SeverityLevel;
    internalNotes?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Message {
    _id: string;
    complaintId: string;
    senderRole: 'employee' | 'dsw';
    message: string;
    isRead: boolean;
    createdAt: string;
}

export interface Evidence {
    _id: string;
    complaintId: string;
    fileUrl: string;
    fileName: string;
    fileType: string;
    fileSize: number;
    uploadedAt: string;
    aiIsReal?: boolean;
    aiScore?: number;
    aiDetails?: Record<string, unknown>;
    aiRatedAt?: string;
}

export interface ComplianceStats {
    totalComplaints: number;
    byStatus: Record<ComplaintStatus, number>;
    bySeverity: Record<SeverityLevel, number>;
    resolvedThisMonth: number;
    pendingComplaints: number;
    aiReviewedCount?: number;
    aiFakeCount?: number;
    avgAiScore?: number | null;
    recentFlagged?: Array<{ _id?: string; fileUrl: string; fileName: string; aiScore?: number; complaintId?: string; aiRatedAt?: string }>;
}

export interface SubmitComplaintResponse {
    caseId: string;
    pin: string;
    complaintId: string;
}

export interface AIImproveResponse {
    improvedText: string;
    detectedSeverity: SeverityLevel;
    guidanceMessage: string;
}
