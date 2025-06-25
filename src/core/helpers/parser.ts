import moment from 'moment'
import 'moment/dist/locale/id';
moment.locale('id');

type colValuefname = 'id' | 'isActive' | 'dateOnly' | 'monthYearOnly' | 'yearOnly' | 'dateTime' | 'number2Fraction' | 'numberNoFraction' | 'number2FractionCurrency' | 'numberNoFractionCurrency' | 'elipsisText' | 'elipsisText100'

export const parserColumnValue = (fname: colValuefname, value: any, param: any = null): any => {
    let toReturn = '';
    if (fname != 'id') {
        switch (fname) {
            case 'isActive':
                if (value == "1") {
                    toReturn = "Data Aktif";
                } else if (value == "0") {
                    toReturn = "Non Aktif";
                }
                break
            case 'dateOnly':
                if (value) toReturn = moment(value).format('LL');
                else toReturn = ''
                break
            case 'monthYearOnly':
                if (value) toReturn = moment(value).format('MMMM YYYY');
                else toReturn = ''
                break
            case 'yearOnly':
                if (value) toReturn = moment(value).format('YYYY');
                else toReturn = ''
                break
            case 'dateTime':
                if (value) toReturn = moment(value).format('dddd, DD MMMM YYYY [pukul] HH:mm:ss');
                else toReturn = ''
                break
            case 'number2Fraction':
                toReturn = !isNaN(value) ? Number(value).toLocaleString('id', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : value
                break
            case 'numberNoFraction':
                toReturn = !isNaN(value) ? Number(value).toLocaleString('id', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) : value
                break
            case 'number2FractionCurrency':
                toReturn = !isNaN(value) ? 'Rp. ' + Number(value).toLocaleString('id', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : value
                break
            case 'numberNoFractionCurrency':
                toReturn = !isNaN(value) ? 'Rp. ' + Number(value).toLocaleString('id', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) : value
                break
            case 'elipsisText':
                if (value.length > 50) {
                    toReturn = value.substring(0, 50) + '...';
                } else {
                    toReturn = value
                }
                break
            case 'elipsisText100':
                if (value.length > 100) {
                    toReturn = value.substring(0, 100) + '...';
                } else {
                    toReturn = value
                }
                break
            default:
                toReturn = value
        }
    }
    return toReturn;
};


type fnameBadge = 'refStatusPaket' | 'refStatusPengembalianDana' | 'refStatusTimeline' | 'refStatusMitraTimeline'
export const parserBadgeClass = (fname: fnameBadge, value: any, param: any = null): any => {
    let toReturn = '';
    switch (fname) {
        
        case 'refStatusMitraTimeline':
            if (value == 'WAIT') {
                toReturn = 'badge-secondary';
            } else if (value == 'OPEN') {
                toReturn = 'badge-light-primary';
            } else if (value == 'FAIL' ) {
                toReturn = 'badge-light-danger';
            } else if (value == 'DONE' ) {
                toReturn = 'badge-light-success';
            }else if ( value == 'SKIP') {
                toReturn = 'badge-light-danger';
            }
            else if ( value == 'ONHOLD') {
                toReturn = 'badge-light-info';
            }
            break
        case 'refStatusPaket':
            if (value == 1) {
                toReturn = 'badge-secondary';
            } else if (value == 2) {
                toReturn = 'badge-light-primary';
            } else if (value == 4) {
                toReturn = 'badge-light-danger';
            } else {
                toReturn = 'badge-info'
            }
            break
        case 'refStatusTimeline':
            if (value == 1) {
                toReturn = 'badge-secondary';
            } else if (value == 2) {
                toReturn = 'badge-light-primary';
            } else if (value == 6) {
                toReturn = 'badge-success';
            } else if (value == 8) {
                toReturn = 'badge-danger';
            } else {
                toReturn = 'badge-info'
            }
            break
        case 'refStatusPengembalianDana':
            if (value == 'dana-dikembalikan') {
                toReturn = 'badge-success';
            }
            else {
                toReturn = 'badge-secondary'
            }
            break
        default:
            toReturn = value
    }
    return toReturn;
};

export default { parserColumnValue,  parserBadgeClass, }

