import { Modal, TextInput, NumberInput, Button, Stack } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import type { ProductFormValues } from '@/types/products.types';
import { useLocalProducts } from '@/store/localProducts.store';

interface AddProductModalProps {
  opened: boolean;
  onClose: () => void;
}

export function AddProductModal({ opened, onClose }: AddProductModalProps) {
  const { addProduct } = useLocalProducts();

  const form = useForm<ProductFormValues>({
    initialValues: {
      title: '',
      brand: '',
      sku: '',
      price: '',
    },
    validate: {
      title: (v) => (v.trim().length === 0 ? 'Введите наименование' : null),
      brand: (v) => (v.trim().length === 0 ? 'Введите вендора' : null),
      sku: (v) => (v.trim().length === 0 ? 'Введите артикул' : null),
      price: (v) => {
        if (v === '' || v === undefined) return 'Введите цену';
        if (Number(v) <= 0) return 'Цена должна быть положительной';
        return null;
      },
    },
  });

  const handleSubmit = form.onSubmit((values) => {
    addProduct(values);
    notifications.show({
      title: 'Продукт добавлен',
      message: `«${values.title}» успешно добавлен в таблицу`,
      color: 'green',
    });
    form.reset();
    onClose();
  });

  const handleClose = () => {
    form.reset();
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Добавить продукт"
      centered
    >
      <form onSubmit={handleSubmit}>
        <Stack gap="sm">
          <TextInput
            label="Наименование"
            placeholder="USB Флэшкарта 16GB"
            withAsterisk
            {...form.getInputProps('title')}
          />
          <TextInput
            label="Вендор"
            placeholder="Samsung"
            withAsterisk
            {...form.getInputProps('brand')}
          />
          <TextInput
            label="Артикул"
            placeholder="RCH45Q1A"
            withAsterisk
            {...form.getInputProps('sku')}
          />
          <NumberInput
            label="Цена, ₽"
            placeholder="48 652"
            min={0}
            thousandSeparator=" "
            withAsterisk
            {...form.getInputProps('price')}
          />
          <Button type="submit" fullWidth mt="sm">
            Добавить
          </Button>
        </Stack>
      </form>
    </Modal>
  );
}
