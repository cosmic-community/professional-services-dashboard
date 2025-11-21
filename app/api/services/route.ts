import { NextResponse } from 'next/server'
import { cosmic } from '@/lib/cosmic'

export async function GET() {
  try {
    const response = await cosmic.objects
      .find({ type: 'services' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return NextResponse.json({ services: response.objects })
  } catch (error) {
    console.error('Error fetching services:', error)
    return NextResponse.json(
      { error: 'Failed to fetch services' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const response = await cosmic.objects.insertOne({
      type: 'services',
      title: body.title,
      metadata: {
        service_name: body.metadata.service_name,
        description: body.metadata.description || "",
        key_features: body.metadata.key_features || "",
        starting_price: body.metadata.starting_price || "",
      }
    })
    
    return NextResponse.json({ service: response.object })
  } catch (error) {
    console.error('Error creating service:', error)
    return NextResponse.json(
      { error: 'Failed to create service' },
      { status: 500 }
    )
  }
}