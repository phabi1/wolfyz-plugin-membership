import { emptyTutor, type Tutor } from './tutor';
import { emptyAddress, type Address } from './address';

export type Participant = {
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    birthdate: string;
    gender: string;
    address: Address;
    nationality: string;
    license_type: 'hobby' | 'competition';
    lesson_id: string;
    comment: string;
    health_questionnaire: string | null;
    identity_photo: string | null;
    medical_certificate: string | null;
    /** Date written on the medical certificate (YYYY-MM-DD), competition license. */
    medical_certificate_date: string;
    /** Doctor who signed the medical certificate, competition license. */
    doctor: string;
    tutor1: Tutor;
    tutor2: Tutor;
    agree_photo: boolean;
    agree_exit: boolean;
    /** Pass'Sport code: deducted from the price once the club has checked it. */
    pass_sport_code: string;
};

export function emptyParticipant(): Participant {
    return {
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        birthdate: '',
        gender: '',
        address: emptyAddress(),
        nationality: '',
        license_type: 'hobby',
        lesson_id: '',
        health_questionnaire: null,
        identity_photo: null,
        medical_certificate: null,
        medical_certificate_date: "",
        doctor: "",
        tutor1: emptyTutor(),
        tutor2: emptyTutor(),
        comment: "",
        agree_photo: false,
        agree_exit: false,
        pass_sport_code: "",
    };
}   