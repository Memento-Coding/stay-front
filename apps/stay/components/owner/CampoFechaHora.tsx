import { useState } from 'react';
import { View, Pressable, TextInput, Platform } from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Calendar, Clock } from 'lucide-react-native';
import { decorativo, etiquetaCampo } from '../../utils/owner/a11y';
import { formatoFecha, getIdioma, localeDe, t } from '@stay/i18n';

type Modo = 'date' | 'time';

interface CampoFechaHoraProps {
  /** «inicio», «finalización»… Se usa en la etiqueta visible y en la accesible. */
  label: string;
  obligatorio?: boolean;
  /** `AAAA-MM-DD`, o vacío. */
  fecha: string;
  /** `HH:MM` en 24 h, o vacío. */
  hora: string;
  onFecha: (fecha: string) => void;
  onHora: (hora: string) => void;
  errorFecha?: string;
  errorHora?: string;
  /** Valor con el que se abre el selector si el campo está vacío. */
  sugerencia: Date;
  /** Primer día elegible en el calendario. */
  minimo?: Date;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Los valores son hora local de pared, igual que los guarda el backend: se
 * construyen y leen con los getters locales de `Date`, nunca con UTC.
 */
function aDate(fecha: string, hora: string, base: Date): Date {
  const d = new Date(base);
  const f = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (f) d.setFullYear(Number(f[1]), Number(f[2]) - 1, Number(f[3]));
  const h = /^(\d{2}):(\d{2})$/.exec(hora);
  if (h) d.setHours(Number(h[1]), Number(h[2]), 0, 0);
  return d;
}

const aFecha = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const aHora = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

const FORMATO_CORTO = () => formatoFecha({
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});
const FORMATO_LARGO = () => formatoFecha({
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

function fechaLegible(fecha: string, formato: Intl.DateTimeFormat): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return null;
  return formato.format(aDate(fecha, '12:00', new Date()));
}

/** Entrada manual en web, donde no hay selector nativo: inserta guion y dos puntos solos. */
function enmascararFecha(texto: string): string {
  const d = texto.replace(/\D/g, '').slice(0, 8);
  return [d.slice(0, 4), d.slice(4, 6), d.slice(6, 8)].filter(Boolean).join('-');
}
function enmascararHora(texto: string): string {
  const d = texto.replace(/\D/g, '').slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}:${d.slice(2)}` : d;
}

export function CampoFechaHora({
  label,
  obligatorio,
  fecha,
  hora,
  onFecha,
  onHora,
  errorFecha,
  errorHora,
  sugerencia,
  minimo,
}: CampoFechaHoraProps) {
  const s = useThemedStyles(createOwnerStyles);
  const { palette, scheme } = useTheme();
  const c = palette.ownerColors;
  // Solo iOS: el selector se despliega bajo el campo. Android usa su diálogo.
  const [abierto, setAbierto] = useState<Modo | null>(null);
  const valor = aDate(fecha, hora, sugerencia);
  const error = errorFecha ?? errorHora;
  const titulo = label.charAt(0).toUpperCase() + label.slice(1);

  const aplicar = (modo: Modo, d: Date) => {
    if (modo === 'date') onFecha(aFecha(d));
    else onHora(aHora(d));
  };

  const abrir = (modo: Modo) => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: valor,
        mode: modo,
        is24Hour: true,
        // TimePicker de Android no admite límites.
        minimumDate: modo === 'date' ? minimo : undefined,
        onValueChange: (_e, d) => aplicar(modo, d),
      });
      return;
    }
    // Si aún no hay valor, abrir el selector ya cuenta como elegir la sugerencia.
    if (modo === 'date' && !fecha) onFecha(aFecha(valor));
    if (modo === 'time' && !hora) onHora(aHora(valor));
    setAbierto((prev) => (prev === modo ? null : modo));
  };

  const etiqueta = (
    <Text style={s.inputLabel} {...decorativo}>
      {titulo}
      {obligatorio ? ' *' : ''}
    </Text>
  );
  const textoError = error ? (
    <Text style={s.fieldError} accessibilityLiveRegion="polite">
      {error}
    </Text>
  ) : null;

  if (Platform.OS === 'web') {
    return (
      <View>
        {etiqueta}
        <View style={s.dateRow}>
          <View style={[s.input, { flex: 3 }, errorFecha ? s.inputInvalid : null]}>
            <Calendar size={18} color={c.secondary} />
            <TextInput
              style={s.inputText}
              value={fecha}
              onChangeText={(t) => onFecha(enmascararFecha(t))}
              placeholder={t('campo.phFecha')}
              maxLength={10}
              keyboardType="number-pad"
              placeholderTextColor={c.onSurfaceVariant}
              accessibilityLabel={etiquetaCampo(t('campo.fechaDe', { label }), { obligatorio, error: errorFecha })}
              accessibilityHint={t('campo.fechaHint')}
            />
          </View>
          <View style={[s.input, { flex: 2 }, errorHora ? s.inputInvalid : null]}>
            <Clock size={18} color={c.secondary} />
            <TextInput
              style={s.inputText}
              value={hora}
              onChangeText={(t) => onHora(enmascararHora(t))}
              placeholder="HH:MM"
              maxLength={5}
              keyboardType="number-pad"
              placeholderTextColor={c.onSurfaceVariant}
              accessibilityLabel={etiquetaCampo(t('campo.horaDe', { label }), { obligatorio, error: errorHora })}
              accessibilityHint={t('campo.horaHint')}
            />
          </View>
        </View>
        {textoError}
      </View>
    );
  }

  const fechaCorta = fechaLegible(fecha, FORMATO_CORTO());
  const fechaLarga = fechaLegible(fecha, FORMATO_LARGO());

  return (
    <View>
      {etiqueta}
      <View style={s.dateRow}>
        <Pressable
          style={[s.input, { flex: 3 }, errorFecha ? s.inputInvalid : null]}
          onPress={() => abrir('date')}
          accessibilityRole="button"
          accessibilityLabel={etiquetaCampo(t('campo.fechaDe', { label }), {
            obligatorio,
            valor: fechaLarga ?? t('campo.sinElegir'),
            error: errorFecha,
          })}
          accessibilityHint={t('campo.abreCalendario')}
          accessibilityState={{ expanded: abierto === 'date' }}
        >
          <Calendar size={18} color={c.secondary} />
          <Text style={fechaCorta ? s.pickerValue : s.pickerPlaceholder} numberOfLines={1}>
            {fechaCorta ?? t('campo.elegirFecha')}
          </Text>
        </Pressable>
        <Pressable
          style={[s.input, { flex: 2 }, errorHora ? s.inputInvalid : null]}
          onPress={() => abrir('time')}
          accessibilityRole="button"
          accessibilityLabel={etiquetaCampo(t('campo.horaDe', { label }), {
            obligatorio,
            valor: hora || t('campo.sinElegir'),
            error: errorHora,
          })}
          accessibilityHint={t('campo.abreHora')}
          accessibilityState={{ expanded: abierto === 'time' }}
        >
          <Clock size={18} color={c.secondary} />
          <Text style={hora ? s.pickerValue : s.pickerPlaceholder} numberOfLines={1}>
            {hora || t('campo.hora')}
          </Text>
        </Pressable>
      </View>
      {textoError}

      {Platform.OS === 'ios' && abierto ? (
        <View style={s.pickerPanel}>
          <DateTimePicker
            value={valor}
            mode={abierto}
            display={abierto === 'date' ? 'inline' : 'spinner'}
            locale={localeDe(getIdioma())}
            themeVariant={scheme}
            accentColor={c.secondary}
            textColor={c.onSurface}
            minimumDate={abierto === 'date' ? minimo : undefined}
            onValueChange={(_e, d) => aplicar(abierto, d)}
          />
          <Pressable
            style={s.pickerDone}
            onPress={() => setAbierto(null)}
            accessibilityRole="button"
            accessibilityLabel={abierto === 'date' ? t('campo.listoFecha') : t('campo.listoHora')}
          >
            <Text style={s.pickerDoneText}>{t('campo.listo')}</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}
