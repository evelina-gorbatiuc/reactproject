import { useEffect } from 'react'
import { useForm, useWatch, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import FormField from './FormField'

const schema = yup.object({
  title: yup
    .string()
    .required('Название обязательно')
    .min(3, 'Минимум 3 символа')
    .max(100, 'Максимум 100 символов'),
  price: yup
    .number()
    .typeError('Введите число')
    .required('Цена обязательна')
    .min(0.01, 'Цена должна быть больше 0')
    .max(100000, 'Цена слишком большая'),
  description: yup
    .string()
    .max(500, 'Максимум 500 символов'),
  category: yup
    .string()
    .required('Категория обязательна'),
  email: yup
    .string()
    .when('category', {
      is: 'electronics',
      then: schema => schema.required('Email обязателен для электроники').email('Неверный формат email'),
      otherwise: schema => schema.notRequired(),
    }),
})

const TEST_DATA = {
  title: 'Тестовый товар',
  price: 99.99,
  description: 'Описание тестового товара',
  category: 'electronics',
  email: 'test@store.com',
}

export default function ProductFormRHF({ editing, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    control,
    formState: { errors, isValid, isDirty },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      title: '',
      price: '',
      description: '',
      category: '',
      email: '',
    },
  })

  const titleWatch = useWatch({ control, name: 'title' })
  const categoryWatch = useWatch({ control, name: 'category' })

  useEffect(() => {
    if (editing) {
      reset({
        title: editing.title || '',
        price: editing.price || '',
        description: editing.description || '',
        category: editing.category || '',
        email: editing.email || '',
      })
    } else {
      reset({ title: '', price: '', description: '', category: '', email: '' })
    }
  }, [editing, reset])

  function fillTestData() {
    Object.entries(TEST_DATA).forEach(([key, val]) => setValue(key, val, { shouldValidate: true }))
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200
    }}>
      <div style={{
        background: 'white', borderRadius: 16, padding: '2rem',
        width: '100%', maxWidth: 480, boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        maxHeight: '90vh', overflowY: 'auto'
      }}>
        <h2 style={{ margin: '0 0 0.5rem', color: '#1a1a2e' }}>
          {editing ? 'Редактировать товар' : 'Добавить товар'}
        </h2>

        {isDirty && (
          <p style={{ color: '#888', fontSize: '0.82rem', margin: '0 0 1rem' }}>
            ✏️ Форма была изменена
          </p>
        )}

        {titleWatch && (
          <div style={{
            background: '#f8f9fa', borderRadius: 8, padding: '0.5rem 0.85rem',
            marginBottom: '1rem', fontSize: '0.88rem', color: '#555'
          }}>
            Предпросмотр: <strong>{titleWatch}</strong>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormField label="Название" error={errors.title?.message}>
            <input
              {...register('title')}
              placeholder="Название товара"
              style={{ width: '100%', padding: '0.6rem 0.9rem', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: '0.95rem', boxSizing: 'border-box' }}
            />
          </FormField>

          <FormField label="Цена ($)" error={errors.price?.message}>
            <input
              {...register('price')}
              type="number"
              step="0.01"
              placeholder="0.00"
              style={{ width: '100%', padding: '0.6rem 0.9rem', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: '0.95rem', boxSizing: 'border-box' }}
            />
          </FormField>

          <FormField label="Категория" error={errors.category?.message}>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  style={{ width: '100%', padding: '0.6rem 0.9rem', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: '0.95rem', boxSizing: 'border-box' }}
                >
                  <option value="">Выберите категорию</option>
                  <option value="electronics">Electronics</option>
                  <option value="clothing">Clothing</option>
                  <option value="furniture">Furniture</option>
                  <option value="groceries">Groceries</option>
                  <option value="other">Other</option>
                </select>
              )}
            />
          </FormField>

          {categoryWatch === 'electronics' && (
            <FormField label="Email для связи" error={errors.email?.message}>
              <input
                {...register('email')}
                type="email"
                placeholder="contact@store.com"
                style={{ width: '100%', padding: '0.6rem 0.9rem', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: '0.95rem', boxSizing: 'border-box' }}
              />
            </FormField>
          )}

          <FormField label="Описание" error={errors.description?.message}>
            <textarea
              {...register('description')}
              placeholder="Описание товара..."
              rows={3}
              style={{ width: '100%', padding: '0.6rem 0.9rem', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: '0.95rem', boxSizing: 'border-box', resize: 'vertical' }}
            />
          </FormField>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
            <button
              type="submit"
              disabled={!isValid}
              style={{
                flex: 1, background: isValid ? '#e94560' : '#ccc', color: 'white',
                border: 'none', padding: '0.7rem', borderRadius: 8,
                cursor: isValid ? 'pointer' : 'not-allowed', fontWeight: 600
              }}
            >
              {editing ? 'Сохранить' : 'Добавить'}
            </button>

            <button
              type="button"
              onClick={fillTestData}
              style={{
                background: '#f0f0f0', color: '#444', border: 'none',
                padding: '0.7rem 1rem', borderRadius: 8, cursor: 'pointer'
              }}
            >
              Тест
            </button>

            <button
              type="button"
              onClick={onCancel}
              style={{
                background: '#fff0f3', color: '#e94560', border: 'none',
                padding: '0.7rem 1rem', borderRadius: 8, cursor: 'pointer'
              }}
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}