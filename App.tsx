import { useEffect, useState } from 'react';
import { Button, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

type ProbeRecord = {
  savedAt: string | null;
  imageName: string | null;
};

export default function App(){
  const [database, setDatabase] = useState < SQLiteDatabase | null > (null);
  const [record, setRecord] = useState <ProbeRecord> ({
    savedAt: null,
    imageName: null,
  });

  const [status, setStatus] = useState('Abriendo SQLite...');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        const db = await openDatabaseAsync('amoxtli-probe.db');

        await db.execAsync(`
          CREATE TABLE IF NOT EXISTS probe (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            saved_at TEXT,
            image_name TEXT
          );
          INSERT OR IGNORE INTO probe (id) VALUES (1);
        `);

        const saved = await db.getFirstAsync<ProbeRecord>(
          'SELECT saved_at AS savedAt, image_name AS imageName FROM probe WHERE id = ?',
          1,
        );

        if (active && saved) {
          setRecord(saved);
          setDatabase(db);
          setStatus('SQLite listo.');
        }
      } catch (error) {
        if (active) setStatus(`Error al abrir SQLite: ${String(error)}`);
      }
    }

    void initialize();
    return () => {
      active = false;
    };
  }, []);

  async function saveRecord() {
    if (!database || busy) return;

    setBusy(true);
    try {
      const savedAt = new Date().toISOString();
      await database.runAsync(
        'UPDATE probe SET saved_at = ? WHERE id = ?',
        savedAt,
        1,
      );
      setRecord((current) => ({ ...current, savedAt }));
      setStatus('Registro guardado.');
    } catch (error) {
      setStatus(`Error al guardar: ${String(error)}`);
    } finally {
      setBusy(false);
    }
  }

  async function importImage() {
    if (!database || busy || record.imageName) return;

    setBusy(true);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/png', 'image/jpeg'],
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled) return;

      const asset = result.assets[0];
      const extension = asset.name.toLowerCase().endsWith('.png') ? 'png' : 'jpg';
      const imageName = `probe-${Date.now()}.${extension}`;

      // La copia del selector es temporal. Guardamos una copia en documentos.
      const destination = new File(Paths.document, imageName);
      await new File(asset.uri).copy(destination);

      await database.runAsync(
        'UPDATE probe SET image_name = ? WHERE id = ?',
        imageName,
        1,
      );
      setRecord((current) => ({ ...current, imageName }));
      setStatus('Imagen importada.');
    } catch (error) {
      setStatus(`Error al importar: ${String(error)}`);
    } finally {
      setBusy(false);
    }
  }

  const image = record.imageName
    ? new File(Paths.document, record.imageName)
    : null;
  const imageExists = image?.exists ?? false;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Amoxtli · Prueba técnica (build 2)</Text>
          <Text accessibilityLiveRegion="polite">{status}</Text>
          <Text>Registro SQLite: {record.savedAt ?? 'Sin guardar'}</Text>

          <View style={styles.actions}>
            <Button
              title="Guardar registro"
              onPress={saveRecord}
              disabled={!database || busy}
            />
            <Button
              title="Importar PNG o JPEG"
              onPress={importImage}
              disabled={!database || busy || Boolean(record.imageName)}
            />
          </View>

          {image && imageExists && (
            <Image
              accessibilityLabel="Imagen importada"
              source={{ uri: image.uri }}
              resizeMode="contain"
              style={styles.image}
            />
          )}

          {image && !imageExists && <Text>El archivo importado falta.</Text>}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
  },
  actions: {
    gap: 8,
  },
  image: {
    width: '100%',
    height: 280,
  },
});